package tn.cepex.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.auth.entity.Organization;

import java.util.UUID;

public interface OrganizationRepository extends JpaRepository<Organization, UUID> {
}
