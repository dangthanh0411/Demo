package com.swp391.pimsbackend.service;

import com.swp391.pimsbackend.model.*;
import com.swp391.pimsbackend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class CommitteeService {

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
    private static final List<String> RECOMMENDATIONS = List.of("Pass", "Conditional Pass", "Fail");

    private final DefenseScheduleRepository defenseScheduleRepository;
    private final EvaluationRepository evaluationRepository;
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;

    public CommitteeService(DefenseScheduleRepository defenseScheduleRepository,
                              EvaluationRepository evaluationRepository,
                              UserRepository userRepository,
                              ProjectRepository projectRepository) {
        this.defenseScheduleRepository = defenseScheduleRepository;
        this.evaluationRepository = evaluationRepository;
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
    }

    public List<Map<String, Object>> getEvaluationItems(Long committeeId) {
        User committee = userRepository.findById(committeeId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy tài khoản hội đồng."));
        if (!"Committee".equals(committee.getRole())) {
            throw new IllegalArgumentException("Tài khoản không phải Committee.");
        }

        return defenseScheduleRepository.findByCommitteeOrderByDefenseDateAsc(committee).stream()
                .map(schedule -> toEvaluationItem(schedule, committeeId))
                .collect(Collectors.toList());
    }

    @Transactional
    public Map<String, Object> submitEvaluation(Long committeeId, Map<String, String> body) {
        User committee = userRepository.findById(committeeId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy tài khoản hội đồng."));
        if (!"Committee".equals(committee.getRole())) {
            throw new IllegalArgumentException("Tài khoản không phải Committee.");
        }

        Long defenseId = Long.parseLong(require(body, "defenseId"));
        DefenseSchedule defense = defenseScheduleRepository.findById(defenseId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy lịch chấm."));
        if (defense.getCommittee() == null || !defense.getCommittee().getId().equals(committeeId)) {
            throw new IllegalArgumentException("Bạn không được phân công chấm nhóm này.");
        }

        double technical = parseScore(body.get("technicalScore"), "Điểm kỹ thuật");
        double presentation = parseScore(body.get("presentationScore"), "Điểm trình bày");
        double innovation = parseScore(body.get("innovationScore"), "Điểm sáng tạo");
        String recommendation = require(body, "recommendation");
        if (!RECOMMENDATIONS.contains(recommendation)) {
            throw new IllegalArgumentException("Kết luận không hợp lệ.");
        }

        Evaluation evaluation = evaluationRepository
                .findByDefenseIdAndEvaluatorId(defenseId, committeeId)
                .orElse(new Evaluation());
        evaluation.setDefense(defense);
        evaluation.setStudentGroup(defense.getStudentGroup());
        evaluation.setEvaluator(committee);
        evaluation.setTechnicalScore(technical);
        evaluation.setPresentationScore(presentation);
        evaluation.setInnovationScore(innovation);
        evaluation.setOverallScore(Math.round(((technical + presentation + innovation) / 3.0) * 10.0) / 10.0);
        evaluation.setFeedback(body.get("feedback"));
        evaluation.setRecommendation(recommendation);

        evaluationRepository.save(evaluation);

        defense.setStatus("Completed");
        defenseScheduleRepository.save(defense);

        return toEvaluationDto(evaluation, defense);
    }

    public Map<String, Object> getEvaluationStats(Long committeeId) {
        long total = defenseScheduleRepository.findByCommitteeOrderByDefenseDateAsc(
                userRepository.findById(committeeId).orElseThrow()).size();
        long completed = evaluationRepository.countByEvaluatorId(committeeId);
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalAssigned", total);
        stats.put("completed", completed);
        stats.put("pending", Math.max(0, total - completed));
        return stats;
    }

    private Map<String, Object> toEvaluationItem(DefenseSchedule schedule, Long committeeId) {
        Map<String, Object> item = new LinkedHashMap<>();
        item.put("defenseId", schedule.getId());
        item.put("groupCode", schedule.getStudentGroup().getGroupCode());
        item.put("groupName", schedule.getStudentGroup().getGroupName());
        item.put("project", findProjectName(schedule.getStudentGroup().getGroupCode()));
        item.put("defenseDate", schedule.getDefenseDate().toLocalDate().toString());
        item.put("timeSlot", schedule.getTimeSlot());
        item.put("location", schedule.getLocation());
        item.put("scheduleStatus", schedule.getStatus());

        evaluationRepository.findByDefenseIdAndEvaluatorId(schedule.getId(), committeeId)
                .ifPresentOrElse(
                        ev -> item.put("evaluation", toEvaluationDto(ev, schedule)),
                        () -> item.put("evaluation", null)
                );
        return item;
    }

    private Map<String, Object> toEvaluationDto(Evaluation evaluation, DefenseSchedule schedule) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", evaluation.getId());
        map.put("defenseId", schedule.getId());
        map.put("groupCode", schedule.getStudentGroup().getGroupCode());
        map.put("groupName", schedule.getStudentGroup().getGroupName());
        map.put("project", findProjectName(schedule.getStudentGroup().getGroupCode()));
        map.put("technicalScore", evaluation.getTechnicalScore());
        map.put("presentationScore", evaluation.getPresentationScore());
        map.put("innovationScore", evaluation.getInnovationScore());
        map.put("overallScore", evaluation.getOverallScore());
        map.put("feedback", evaluation.getFeedback());
        map.put("recommendation", evaluation.getRecommendation());
        map.put("submittedAt", evaluation.getUpdatedAt() != null
                ? evaluation.getUpdatedAt().format(DATE_FMT) : "");
        return map;
    }

    private String findProjectName(String groupCode) {
        return projectRepository.findByGroupId(groupCode).stream()
                .findFirst()
                .map(Project::getName)
                .orElse("—");
    }

    private double parseScore(String value, String label) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Thiếu " + label + ".");
        }
        double score = Double.parseDouble(value);
        if (score < 0 || score > 10) {
            throw new IllegalArgumentException(label + " phải từ 0 đến 10.");
        }
        return score;
    }

    private String require(Map<String, String> body, String key) {
        String value = body.get(key);
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Thiếu trường: " + key);
        }
        return value.trim();
    }
}
