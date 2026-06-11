package com.swp391.pimsbackend;

import com.swp391.pimsbackend.model.*;
import com.swp391.pimsbackend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final MentorClassRepository mentorClassRepository;
    private final StudentGroupRepository studentGroupRepository;
    private final MentorRequestRepository mentorRequestRepository;
    private final SubmissionRepository submissionRepository;
    private final ProjectRepository projectRepository;
    private final SemesterRepository semesterRepository;
    private final DefenseScheduleRepository defenseScheduleRepository;

    public DataInitializer(UserRepository userRepository,
                           MentorClassRepository mentorClassRepository,
                           StudentGroupRepository studentGroupRepository,
                           MentorRequestRepository mentorRequestRepository,
                           SubmissionRepository submissionRepository,
                           ProjectRepository projectRepository,
                           SemesterRepository semesterRepository,
                           DefenseScheduleRepository defenseScheduleRepository) {
        this.userRepository = userRepository;
        this.mentorClassRepository = mentorClassRepository;
        this.studentGroupRepository = studentGroupRepository;
        this.mentorRequestRepository = mentorRequestRepository;
        this.submissionRepository = submissionRepository;
        this.projectRepository = projectRepository;
        this.semesterRepository = semesterRepository;
        this.defenseScheduleRepository = defenseScheduleRepository;
    }

    @Override
    public void run(String... args) {
        User admin = seedUser("admin@fpt.edu.vn", "admin123", "Admin", true, true,
                "Admin User", "0394436546", "IT");
        User student = seedUser("student@fpt.edu.vn", "student123", "Student", true, true,
                "Nguyễn Văn A", "0987654321", "IT");
        User student2 = seedUser("student2@fpt.edu.vn", "student123", "Student", true, true,
                "Trần Thị B", "0987654322", "IT");
        User mentor = seedUser("mentor@fpt.edu.vn", "mentor123", "Mentor", true, true,
                "Dr. Mentor One", "0901234567", "Software Engineering");
        User mentor2 = seedUser("mentor2@fpt.edu.vn", "mentor123", "Mentor", true, true,
                "Dr. Mentor Two", "0901234568", "Software Engineering");
        User committee = seedUser("committee@fpt.edu.vn", "committee123", "Committee", true, true,
                "Committee Member", "0909876543", "Academic Affairs");
        User committee2 = seedUser("committee2@fpt.edu.vn", "committee123", "Committee", true, true,
                "Committee Member 2", "0909876544", "Academic Affairs");

        if (mentorClassRepository.count() == 0) {
            seedMentorData(mentor, mentor2, student, student2);
        }

        if (semesterRepository.count() == 0) {
            seedSemesterAndDefense(committee, committee2);
        }
    }

    private void seedMentorData(User mentor, User mentor2, User student, User student2) {
        MentorClass capstone = mentorClassRepository.save(new MentorClass(
                "capstone-fa24", "Capstone Project", "FA24_CAP391", "Fall 2024", "Hà Nội", mentor));
        MentorClass software = mentorClassRepository.save(new MentorClass(
                "software-fa24", "Software Project", "FA24_SW391", "Fall 2024", "Hà Nội", mentor));

        StudentGroup alpha = saveGroup("SE1701", "Team Alpha", "Software Engineering",
                "Nguyễn Văn A, Trần Thị B, Lê Văn C, Phạm Thị D",
                85, 3, 5, "2 giờ trước", capstone, mentor);
        StudentGroup api = saveGroup("SE1703", "Team API", "Software Engineering",
                "Hoàng Văn E, Vũ Thị F, Đặng Văn G",
                43, 1, 5, "6 ngày trước", capstone, mentor);
        StudentGroup vision = saveGroup("AI1604", "Team Vision", "Artificial Intelligence",
                "Vũ Văn H, Lý Thị I",
                62, 2, 5, "1 ngày trước", capstone, mentor);
        saveGroup("SE1802", "Team Delta", "Software Engineering",
                "Phạm Văn K, Ngô Thị L, Bùi Văn M, Đinh Thị N",
                55, 2, 4, "3 giờ trước", software, mentor);

        saveProject("SmartTeam PIMS", "Hệ thống quản lý dự án học thuật", "In Progress", "SE1701", mentor, 78);
        saveProject("EcoTrack Mobile", "Ứng dụng theo dõi môi trường", "In Progress", "SE1704", mentor, 65);
        saveProject("EduChain Ledger", "Blockchain cho chứng chỉ số", "On Hold", "AI1604", mentor, 42);
        saveProject("E-Commerce API", "API thương mại điện tử", "In Progress", "SE1703", mentor, 43);
        saveProject("Fleet Management System", "Quản lý đội xe", "In Progress", "SE1802", mentor, 55);

        if (mentorRequestRepository.count() == 0) {
            saveRequest(mentor, student2, "SE1705", "Team Nexus", "IoT Smart Home Hub", 4,
                    "Software Engineering",
                    "Chúng em xây dựng hệ thống smart home phi tập trung và rất mong được thầy hướng dẫn.",
                    "https://docs.google.com/document/d/proposal-nexus", "Pending");
            saveRequest(mentor, student, "AI1702", "Team Apex", "FinTech Mobile App", 3,
                    "Artificial Intelligence",
                    "Nhóm em tập trung vào fraud detection cho ví điện tử sinh viên.",
                    "https://docs.google.com/document/d/proposal-apex", "Pending");
            saveRequest(mentor, student2, "SE1708", "Team Orion", "Campus Event Manager", 4,
                    "Software Engineering",
                    "Đề tài quản lý sự kiện campus, đã có wireframe và backlog sprint 1.",
                    "https://docs.google.com/document/d/proposal-orion", "Accepted");
        }

        if (submissionRepository.count() == 0) {
            saveSubmission("SE1701", "Team Alpha", "SmartTeam PIMS", mentor,
                    "System Architecture Document", "Milestone 2",
                    "Pending", LocalDate.now().plusDays(2), "Nguyễn Văn A");
            saveSubmission("AI1604", "Team Vision", "EduChain Ledger", mentor,
                    "Midterm Report", "Midterm",
                    "Pending", LocalDate.now().minusDays(1), "Vũ Văn H");
            saveSubmission("SE1704", "Team Nexus", "EcoTrack Mobile", mentor,
                    "Schema Design", "Milestone 1",
                    "Graded", LocalDate.now().minusDays(5), "Hoàng Văn E",
                    "Schema tốt, cần bổ sung index cho bảng submissions.", "Good");
            saveSubmission("SE1701", "Team Alpha", "SmartTeam PIMS", mentor,
                    "Database Design", "Milestone 2 — Thiết kế hệ thống",
                    "Graded", LocalDate.now().minusDays(2), "Trần Thị B",
                    "Database schema chưa chuẩn hóa đủ. Nên tách bảng users và profiles.", "Needs Improvement");
        }
    }

    private User seedUser(String username, String password, String role,
                          boolean approved, boolean profileComplete,
                          String fullName, String phone, String department) {
        return userRepository.findByUsername(username)
                .orElseGet(() -> userRepository.save(
                        new User(username, password, role, approved, profileComplete,
                                fullName, phone, department)
                ));
    }

    private StudentGroup saveGroup(String code, String name, String major, String members,
                                   int progress, int milestoneDone, int milestoneTotal,
                                   String lastActive, MentorClass cls, User mentor) {
        StudentGroup group = new StudentGroup();
        group.setGroupCode(code);
        group.setGroupName(name);
        group.setMajor(major);
        group.setMemberNames(members);
        group.setProgress(progress);
        group.setMilestoneDone(milestoneDone);
        group.setMilestoneTotal(milestoneTotal);
        group.setLastActive(lastActive);
        group.setMentorClass(cls);
        group.setMentor(mentor);
        return studentGroupRepository.save(group);
    }

    private void saveProject(String name, String desc, String status, String groupId, User mentor, int progress) {
        if (projectRepository.findByGroupId(groupId).isEmpty()) {
            projectRepository.save(new Project(name, desc, status, LocalDateTime.now(),
                    LocalDateTime.now().plusMonths(4), groupId, mentor, progress));
        }
    }

    private void saveRequest(User mentor, User student, String groupCode, String groupName,
                             String project, int members, String major, String message,
                             String proposalLink, String status) {
        MentorRequest req = new MentorRequest();
        req.setMentor(mentor);
        req.setStudent(student);
        req.setGroupCode(groupCode);
        req.setGroupName(groupName);
        req.setProjectTitle(project);
        req.setMemberCount(members);
        req.setMajor(major);
        req.setMessage(message);
        req.setProposalLink(proposalLink);
        req.setStatus(status);
        mentorRequestRepository.save(req);
    }

    private void saveSubmission(String groupCode, String groupName, String project, User mentor,
                                String title, String milestone, String status,
                                LocalDate dueDate, String studentName) {
        saveSubmission(groupCode, groupName, project, mentor, title, milestone, status, dueDate, studentName, null, null);
    }

    private void saveSubmission(String groupCode, String groupName, String project, User mentor,
                                String title, String milestone, String status,
                                LocalDate dueDate, String studentName,
                                String feedback, String rating) {
        Submission s = new Submission();
        s.setGroupCode(groupCode);
        s.setGroupName(groupName);
        s.setProjectTitle(project);
        s.setMentor(mentor);
        s.setTitle(title);
        s.setMilestone(milestone);
        s.setStatus(status);
        s.setDueDate(dueDate);
        s.setSubmittedAt(LocalDateTime.now().minusDays(2));
        s.setFileUrl("#");
        s.setStudentName(studentName);
        s.setFeedback(feedback);
        s.setRating(rating);
        submissionRepository.save(s);
    }

    private void seedSemesterAndDefense(User committee, User committee2) {
        Semester fall24 = new Semester();
        fall24.setCode("FA24_CAP391");
        fall24.setName("Capstone Fall 2024");
        fall24.setDescription("Kỳ Capstone Project Fall 2024 — FPT University");
        fall24.setStartDate(LocalDate.of(2024, 9, 1));
        fall24.setEndDate(LocalDate.of(2024, 12, 31));
        fall24.setStatus("Active");
        fall24 = semesterRepository.save(fall24);

        Semester sp25 = new Semester();
        sp25.setCode("SP25_SW391");
        sp25.setName("Software Project Spring 2025");
        sp25.setDescription("Kỳ Software Project Spring 2025");
        sp25.setStartDate(LocalDate.of(2025, 1, 15));
        sp25.setEndDate(LocalDate.of(2025, 5, 30));
        sp25.setStatus("Planning");
        semesterRepository.save(sp25);

        if (defenseScheduleRepository.count() > 0) {
            return;
        }

        LocalDateTime slot1 = LocalDate.of(2026, 6, 15).atTime(8, 0);
        saveDefense(fall24, "SE1701", committee, slot1, "Ca 1: 08:00 — 10:30", "P.301 — Tòa Alpha");
        saveDefense(fall24, "AI1604", committee, slot1, "Ca 1: 08:00 — 10:30", "P.301 — Tòa Alpha");
        saveDefense(fall24, "SE1703", committee, slot1, "Ca 1: 08:00 — 10:30", "P.301 — Tòa Alpha");

        LocalDateTime slot2 = LocalDate.of(2026, 6, 15).atTime(13, 30);
        saveDefense(fall24, "SE1802", committee2, slot2, "Ca 2: 13:30 — 16:00", "P.302 — Tòa Alpha");
    }

    private void saveDefense(Semester semester, String groupCode, User committee,
                             LocalDateTime defenseDate, String timeSlot, String location) {
        studentGroupRepository.findByGroupCode(groupCode).ifPresent(group -> {
            DefenseSchedule schedule = new DefenseSchedule();
            schedule.setSemester(semester);
            schedule.setStudentGroup(group);
            schedule.setCommittee(committee);
            schedule.setDefenseDate(defenseDate);
            schedule.setTimeSlot(timeSlot);
            schedule.setLocation(location);
            schedule.setStatus("Scheduled");
            schedule.setNotes("Lịch bảo vệ Capstone");
            defenseScheduleRepository.save(schedule);
        });
    }
}
