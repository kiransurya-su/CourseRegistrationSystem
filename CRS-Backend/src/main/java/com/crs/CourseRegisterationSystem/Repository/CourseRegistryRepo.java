package com.crs.CourseRegisterationSystem.Repository;

import com.crs.CourseRegisterationSystem.Model.CourseRegistry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRegistryRepo extends JpaRepository <CourseRegistry,Integer> {
}
