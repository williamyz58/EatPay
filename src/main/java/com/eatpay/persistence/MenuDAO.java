package com.eatpay.persistence;

import com.eatpay.application.dtos.MenuDTO;
import com.eatpay.domain.Menu;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class MenuDAO implements com.eatpay.application.daosInterface.MenuDAO {
    private JdbcTemplate jdbcTemplate;
    RowMapperImpl<MenuDTO> menuRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(MenuDTO.class);

    public MenuDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void createMenu(Menu menu) {
        final var insertMenu="INSERT INTO menu(name,description,restaurant_id,state) VALUES(?,?,?,?)";
        this.jdbcTemplate.update(insertMenu,menu.getName(),menu.getDescription(),menu.getRestaurant_id(),"INACTIVE");
    }
}
