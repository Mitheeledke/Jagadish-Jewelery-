package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.ShopInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;
import java.util.UUID;

public interface ShopInfoRepository extends JpaRepository<ShopInfo, UUID> {

    @Query("SELECT s FROM ShopInfo s WHERE s.deleted = false ORDER BY s.createdAt DESC")
    Optional<ShopInfo> findFirstActive();

    boolean existsByDeletedFalse();

}