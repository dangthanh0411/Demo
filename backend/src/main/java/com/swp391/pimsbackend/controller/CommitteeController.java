package com.swp391.pimsbackend.controller;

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

    public CommitteeController(MentorService mentorService) {
        this.mentorService = mentorService;
    }

    @GetMapping("/feedbacks")
    public ResponseEntity<List<Map<String, Object>>> getFeedbacks() {
        return ResponseEntity.ok(mentorService.getCommitteeFeedbacks());
    }
}
