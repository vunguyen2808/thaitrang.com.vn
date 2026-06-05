package com.team.project.database.repository;

import com.team.project.database.entity.PurchaseTransactionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface PurchaseTransactionEntityRepository extends JpaRepository<PurchaseTransactionEntity, UUID> {
}
