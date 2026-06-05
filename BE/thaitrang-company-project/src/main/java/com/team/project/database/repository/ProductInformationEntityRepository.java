package com.team.project.database.repository;

import com.team.project.database.entity.ProductInformationEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProductInformationEntityRepository extends JpaRepository<ProductInformationEntity, UUID> {
}

