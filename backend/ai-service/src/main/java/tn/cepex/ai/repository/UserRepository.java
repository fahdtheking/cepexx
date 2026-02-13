package tn.cepex.ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.ai.entity.User;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
}
