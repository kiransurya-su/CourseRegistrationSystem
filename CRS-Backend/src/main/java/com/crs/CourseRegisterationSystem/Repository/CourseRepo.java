package com.crs.CourseRegisterationSystem.Repository;

import com.crs.CourseRegisterationSystem.Model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepo extends JpaRepository<Course,String> {
}
