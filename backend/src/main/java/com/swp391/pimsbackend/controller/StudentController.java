package com.swp391.pimsbackend.controller;

import com.swp391.pimsbackend.service.StudentCourseService;
import com.swp391.pimsbackend.service.TopicGroupService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentCourseService studentCourseService;
    private final TopicGroupService topicGroupService;

    public StudentController(StudentCourseService studentCourseService,
                             TopicGroupService topicGroupService) {
        this.studentCourseService = studentCourseService;
        this.topicGroupService = topicGroupService;
    }

    @GetMapping("/{studentId}/courses")
    public ResponseEntity<List<Map<String, Object>>> getMyCourses(@PathVariable Long studentId) {
        return ResponseEntity.ok(studentCourseService.getMyCourses(studentId));
    }

    @PostMapping("/{studentId}/courses/join")
    public ResponseEntity<?> joinCourse(@PathVariable Long studentId,
                                        @RequestBody Map<String, String> body) {
        try {
            return ResponseEntity.ok(studentCourseService.joinCourse(studentId, body.get("classCode")));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/{studentId}/courses/{classSlug}/topics")
    public ResponseEntity<?> getCourseTopics(@PathVariable Long studentId, @PathVariable String classSlug) {
        try {
            return ResponseEntity.ok(topicGroupService.getStudentTopics(studentId, classSlug));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/{studentId}/topics/{topicId}/join")
    public ResponseEntity<?> joinTopic(@PathVariable Long studentId, @PathVariable Long topicId) {
        try {
            return ResponseEntity.ok(topicGroupService.joinTopic(studentId, topicId));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
