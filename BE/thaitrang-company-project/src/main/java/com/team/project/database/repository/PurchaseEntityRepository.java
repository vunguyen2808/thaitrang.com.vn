package com.team.project.database.repository;

import com.team.project.database.entity.ProductCategoryEntity;
import com.team.project.database.entity.PurchaseEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PurchaseEntityRepository extends JpaRepository<PurchaseEntity, UUID> {

    List<PurchaseEntity> findAllByOrderByUpdateTimeDesc();

    List<PurchaseEntity> findByCustomerPhoneOrderByCreateTimeDesc(String customerPhone);
}
