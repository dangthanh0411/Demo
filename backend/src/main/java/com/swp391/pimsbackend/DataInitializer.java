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
        userRepository.findByUsername("admin@fpt.edu.vn")
                .orElseGet(() -> userRepository.save(
                        new User(
                                "admin@fpt.edu.vn",
                                "admin123",
                                "Admin",
                                true,
                                true,
                                null,
                                null,
                                null
                        )
                ));
    }
}
