package com.cosmos.webvapp.repo;

import com.cosmos.webvapp.model.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface JobRepo extends JpaRepository<JobPost, Integer> {
    // ArrayList to store JobPost objects
    @Query("SELECT j FROM JobPost j JOIN j.postTechStack t " +
            "WHERE LOWER(j.postProfile) LIKE %:keyword% " +
            "OR LOWER(j.postDesc) LIKE %:keyword% " +
            "OR LOWER(t) LIKE %:keyword%")
    List<JobPost> findByKeyword(@Param("keyword") String keyword);


}

