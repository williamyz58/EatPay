package com.eatpay.persistence;

import com.eatpay.application.dtos.CategoryDTO;
import com.eatpay.domain.Category;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class CategoryDAO implements com.eatpay.application.daosInterface.CategoryDAO {
    private JdbcTemplate jdbcTemplate;
    RowMapperImpl<CategoryDTO> categoryRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(CategoryDTO.class);

    public CategoryDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    @Override
    public void createCategory(Category category) {
        final var insertUser="INSERT INTO category(name,description,menu_id,restaurant_id) VALUES(?,?,?,?)";
        this.jdbcTemplate.update(insertUser,category.getName(),category.getDescription(),category.getMenu_id(),category.getRestaurant_id());
    }
}
