package com.team.project.database.repository;

import com.team.project.database.entity.AccountEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface AccountEntityRepository extends JpaRepository<AccountEntity, UUID> {

    boolean existsByUserLogin(String userLogin);

    Optional<AccountEntity> findByUserLogin(String userLogin);
}

