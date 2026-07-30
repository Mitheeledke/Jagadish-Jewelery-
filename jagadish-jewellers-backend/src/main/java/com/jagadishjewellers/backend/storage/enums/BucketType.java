package com.jagadishjewellers.backend.storage.enums;

public enum BucketType {

    CATEGORY("categories"),

    PRODUCT("products"),

    SHOP("shop"),

    BANNER("banners");

    private final String folder;

    BucketType(String folder) {
        this.folder = folder;
    }

    public String getFolder() {
        return folder;
    }
}
