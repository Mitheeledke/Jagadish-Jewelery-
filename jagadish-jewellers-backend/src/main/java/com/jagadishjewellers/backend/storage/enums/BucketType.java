package com.jagadishjewellers.backend.storage.enums;

public enum BucketType {

    CATEGORY("categories"),

    PRODUCT("products"),

    SHOP("shop"),

    BANNER("banners");

    private final String directory;

    BucketType(String directory) {
        this.directory = directory;
    }

    public String getDirectory() {
        return directory;
    }
}
