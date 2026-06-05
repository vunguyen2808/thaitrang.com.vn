package com.team.project.database.repository;

import com.team.project.database.entity.ProductEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductEntityRepository extends JpaRepository<ProductEntity, UUID> {

    List<ProductEntity> findAllByOrderByUpdateTimeDesc();

    List<ProductEntity> findAllByStatusOrderByUpdateTimeDesc(ActiveStatus status);

    List<ProductEntity> findAllByCollection_IdAndStatusOrderByUpdateTimeDesc(UUID collectionId, ActiveStatus status);

    List<ProductEntity> findAllBySubCategory_IdAndStatusOrderByUpdateTimeDesc(UUID subcategoryId, ActiveStatus status);

    List<ProductEntity> findAllByTrendingAndStatusOrderByUpdateTimeDesc(boolean trending, ActiveStatus status);

    List<ProductEntity> findAllByNewArrivalAndStatusOrderByUpdateTimeDesc(boolean newArrival, ActiveStatus status);

    List<ProductEntity> findAllByCollection_IdAndTrendingAndStatusOrderByUpdateTimeDesc(UUID collectionId, boolean trending, ActiveStatus status);
}

