package com.cosmos.webvapp.service;

import com.cosmos.webvapp.model.JobPost;
import com.cosmos.webvapp.repo.JobRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepo repo;

    public List<JobPost> getAllJobs() {
        return repo.findAll();
    }

    public JobPost getJobById(int id) {
        return repo.findById(id).orElse(null);
    }

    public void addJob(JobPost job) {
        repo.save(job);
    }

    public List<JobPost> searchJobs(String keyword) {
        return repo.findByKeyword(keyword.toLowerCase());
    }


    public void updateJob(JobPost job) {
        repo.save(job);
    }

    public void deleteJob(int id) {
        repo.deleteById(id);
    }
}
