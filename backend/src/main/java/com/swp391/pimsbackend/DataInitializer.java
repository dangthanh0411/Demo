package com.swp391.pimsbackend;

import com.swp391.pimsbackend.model.User;
import com.swp391.pimsbackend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;

    public DataInitializer(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        seedUser("admin@fpt.edu.vn", "admin123", "Admin", true, true,
                "Admin User", "0394436546", "IT");
        seedUser("student@fpt.edu.vn", "student123", "Student", true, true,
                "Nguyễn Văn A", "0987654321", "IT");
        seedUser("student2@fpt.edu.vn", "student123", "Student", true, true,
                "Trần Thị B", "0987654322", "IT");
        seedUser("mentor@fpt.edu.vn", "mentor123", "Mentor", true, true,
                "Dr. Mentor One", "0901234567", "Software Engineering");
        seedUser("mentor2@fpt.edu.vn", "mentor123", "Mentor", true, true,
                "Dr. Mentor Two", "0901234568", "Software Engineering");
        seedUser("committee@fpt.edu.vn", "committee123", "Committee", true, true,
                "Committee Member", "0909876543", "Academic Affairs");
        seedUser("committee2@fpt.edu.vn", "committee123", "Committee", true, true,
                "Committee Member 2", "0909876544", "Academic Affairs");
    }

    private void seedUser(String username, String password, String role,
                          boolean approved, boolean profileComplete,
                          String fullName, String phone, String department) {
        userRepository.findByUsername(username)
                .orElseGet(() -> userRepository.save(
                        new User(username, password, role, approved, profileComplete,
                                fullName, phone, department)
                ));
    }
}
