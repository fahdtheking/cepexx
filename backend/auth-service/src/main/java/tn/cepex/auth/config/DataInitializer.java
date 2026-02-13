package tn.cepex.auth.config;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import tn.cepex.auth.entity.Role;
import tn.cepex.auth.entity.User;
import tn.cepex.auth.repository.UserRepository;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByEmail("admin@cepex.tn").isEmpty()) {
            var admin = User.builder()
                    .firstName("CEPEX")
                    .lastName("Admin")
                    .email("admin@cepex.tn")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.CEPEX_ADMIN)
                    .isActive(true)
                    .build();
            userRepository.save(admin);
        }
    }
}
