package com.swp391.pimsbackend.controller;

import com.swp391.pimsbackend.model.DefenseSchedule;
import com.swp391.pimsbackend.model.MentorClass;
import com.swp391.pimsbackend.model.Semester;
import com.swp391.pimsbackend.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/semesters")
    public ResponseEntity<List<Map<String, Object>>> getSemesters() {
        return ResponseEntity.ok(adminService.getSemesters());
    }

    @PostMapping("/semesters")
    public ResponseEntity<?> createSemester(@RequestBody Map<String, String> body) {
        try {
            Semester saved = adminService.createSemester(body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/semesters/{id}")
    public ResponseEntity<?> updateSemester(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            Semester saved = adminService.updateSemester(id, body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @DeleteMapping("/semesters/{id}")
    public ResponseEntity<?> deleteSemester(@PathVariable Long id) {
        try {
            adminService.deleteSemester(id);
            return ResponseEntity.ok(Map.of("message", "Đã xóa kỳ học."));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/defense-schedules")
    public ResponseEntity<List<Map<String, Object>>> getDefenseSchedules() {
        return ResponseEntity.ok(adminService.getDefenseSchedules());
    }

    @GetMapping("/student-groups")
    public ResponseEntity<List<Map<String, Object>>> getStudentGroups() {
        return ResponseEntity.ok(adminService.getStudentGroupOptions());
    }

    @PostMapping("/defense-schedules")
    public ResponseEntity<?> createDefenseSchedule(@RequestBody Map<String, String> body) {
        try {
            DefenseSchedule saved = adminService.createDefenseSchedule(body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/defense-schedules/{id}")
    public ResponseEntity<?> updateDefenseSchedule(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            DefenseSchedule saved = adminService.updateDefenseSchedule(id, body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @DeleteMapping("/defense-schedules/{id}")
    public ResponseEntity<?> deleteDefenseSchedule(@PathVariable Long id) {
        try {
            adminService.deleteDefenseSchedule(id);
            return ResponseEntity.ok(Map.of("message", "Đã xóa lịch chấm."));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/classes")
    public ResponseEntity<List<Map<String, Object>>> getMentorClasses() {
        return ResponseEntity.ok(adminService.getMentorClasses());
    }

    @PostMapping("/classes")
    public ResponseEntity<?> createMentorClass(@RequestBody Map<String, String> body) {
        try {
            MentorClass saved = adminService.createMentorClass(body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/classes/{id}")
    public ResponseEntity<?> updateMentorClass(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            MentorClass saved = adminService.updateMentorClass(id, body);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @DeleteMapping("/classes/{id}")
    public ResponseEntity<?> deleteMentorClass(@PathVariable Long id) {
        try {
            adminService.deleteMentorClass(id);
            return ResponseEntity.ok(Map.of("message", "Đã xóa class."));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/evaluations")
    public ResponseEntity<List<Map<String, Object>>> getEvaluationOverview() {
        return ResponseEntity.ok(adminService.getEvaluationOverview());
    }

    @GetMapping("/reports")
    public ResponseEntity<Map<String, Object>> getReports() {
        return ResponseEntity.ok(adminService.getReports());
    }
}
