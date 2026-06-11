package com.swp391.pimsbackend.controller;

import com.swp391.pimsbackend.service.AdminService;
import com.swp391.pimsbackend.service.CommitteeService;
import com.swp391.pimsbackend.service.MentorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/committee")
@CrossOrigin(origins = "*")
public class CommitteeController {

    private final MentorService mentorService;
    private final AdminService adminService;
    private final CommitteeService committeeService;

    public CommitteeController(MentorService mentorService,
                               AdminService adminService,
                               CommitteeService committeeService) {
        this.mentorService = mentorService;
        this.adminService = adminService;
        this.committeeService = committeeService;
    }

    @GetMapping("/feedbacks")
    public ResponseEntity<List<Map<String, Object>>> getFeedbacks() {
        return ResponseEntity.ok(mentorService.getCommitteeFeedbacks());
    }

    @GetMapping("/schedules")
    public ResponseEntity<List<Map<String, Object>>> getSchedules() {
        return ResponseEntity.ok(adminService.getCommitteeScheduleSlots());
    }

    @GetMapping("/evaluations/{committeeId}")
    public ResponseEntity<?> getEvaluations(@PathVariable Long committeeId) {
        try {
            return ResponseEntity.ok(committeeService.getEvaluationItems(committeeId));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/evaluations/{committeeId}/stats")
    public ResponseEntity<?> getEvaluationStats(@PathVariable Long committeeId) {
        try {
            return ResponseEntity.ok(committeeService.getEvaluationStats(committeeId));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/evaluations/{committeeId}")
    public ResponseEntity<?> submitEvaluation(@PathVariable Long committeeId,
                                              @RequestBody Map<String, String> body) {
        try {
            return ResponseEntity.ok(committeeService.submitEvaluation(committeeId, body));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
