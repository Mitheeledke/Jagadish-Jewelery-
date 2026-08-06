package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.ShopInfo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ShopInfoRepository extends JpaRepository<ShopInfo, UUID> {

    Optional<ShopInfo> findFirstByDeletedFalse();

    boolean existsByDeletedFalse();

}