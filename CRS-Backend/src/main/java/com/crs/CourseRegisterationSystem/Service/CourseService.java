package com.crs.CourseRegisterationSystem.Service;

import com.crs.CourseRegisterationSystem.Model.Course;
import com.crs.CourseRegisterationSystem.Model.CourseRegistry;
import com.crs.CourseRegisterationSystem.Repository.CourseRegistryRepo;
import com.crs.CourseRegisterationSystem.Repository.CourseRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
    @Autowired
    CourseRepo courseRepo;
    @Autowired
    CourseRegistryRepo courseRegistryRepo;
    public List<Course> availableCourses() {
        return courseRepo.findAll();
    }

    public List<CourseRegistry> enrolledStudents() {
        return courseRegistryRepo.findAll();
    }

    public void enrolledCourse(String name, String emailId, String courseName) {
        CourseRegistry courseRegistry = new CourseRegistry(name,emailId,courseName);
        courseRegistryRepo.save(courseRegistry);
    }
}
