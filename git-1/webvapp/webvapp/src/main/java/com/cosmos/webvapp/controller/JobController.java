package com.cosmos.webvapp.controller;

import com.cosmos.webvapp.model.JobPost;
import com.cosmos.webvapp.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")

public class JobController {

    @Autowired
    private JobService service;

    @GetMapping("/jobs")
    public List<JobPost> viewJobs() {
        return service.getAllJobs();
    }

    @GetMapping("/jobs/search")
    public ResponseEntity<List<JobPost>> searchJobs(@RequestParam String keyword) {
        List<JobPost> results = service.searchJobs(keyword);
        return ResponseEntity.ok(results);
    }


    @PostMapping("/jobs")
    public ResponseEntity<String> handleForm(@RequestBody JobPost jobPost) {
        service.addJob(jobPost);
        return ResponseEntity.ok("Job added successfully");
    }
    @PutMapping("/jobs/{id}")
    public ResponseEntity<String> updateForm(@PathVariable int id, @RequestBody JobPost jobPost) {
        jobPost.setPostId(id); // Ensure the ID from URL is used
        service.updateJob(jobPost);
        return ResponseEntity.ok("Job updated successfully");
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<String> deleteJob(@PathVariable int id) {
        service.deleteJob(id);
        return ResponseEntity.ok("Job deleted successfully");
    }

}

