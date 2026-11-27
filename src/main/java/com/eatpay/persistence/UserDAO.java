package com.eatpay.persistence;
import com.eatpay.application.dtos.UserDTO;
import com.eatpay.domain.User;
import org.springframework.jdbc.core.JdbcTemplate;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
 import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
 import org.springframework.stereotype.Repository;

    @Repository
    public class UserDAO implements com.eatpay.application.daosInterface.UserDAO {
        private JdbcTemplate jdbcTemplate;
        RowMapperImpl<UserDTO> userRowMapper =
                JdbcTemplateMapperFactory
                        .newInstance()
                        .addKeys("id")
                        .newRowMapper(UserDTO.class);

        public UserDAO(JdbcTemplate jdbcTemplate) {
            this.jdbcTemplate = jdbcTemplate;
        }
        @Override
        public UserDTO createUser(User user) {
            final var insertUser="INSERT INTO user(name,phone,email,type) VALUES(?,?,?,?)";
            this.jdbcTemplate.update(insertUser,user.getName(),user.getPhone(),user.getEmail(),user.getType());
            return new UserDTO(user);
        }

        @Override
        public UserDTO addUserToTable(String userId, String restaurantId, String tableId) {
            final var updateSql = "UPDATE user SET restaurant_id=(?),table_id=(?) WHERE id=(?)";
            jdbcTemplate.update(updateSql,restaurantId,tableId,userId);
            final var getSql = "SELECT * FROM `user` WHERE id=?";
            UserDTO userDTO=jdbcTemplate.queryForObject(getSql, userRowMapper,userId);
            return jdbcTemplate.queryForObject(getSql, userRowMapper,userId);
            //return new UserDTO(jdbcTemplate.queryForObject(getSql, userRowMapper,userId),restaurantId,tableId);
        }

        @Override
        public UserDTO getUserById(int userId) {
            try {
                final var getSql = "SELECT * FROM `user` WHERE id=?";
                return jdbcTemplate.queryForObject(getSql, userRowMapper,userId);
            }catch (Exception e){
                return null;
            }
        }

        @Override
        public UserDTO getUserByEmail(String email) {
            try {
                final var getSql = "SELECT * FROM `user` WHERE email=?";
                return jdbcTemplate.queryForObject(getSql, userRowMapper,email);
            }catch (Exception e){
                return null;
            }
         }

        @Override
        public void changeUserType(String id) {
            final var updateSql = "UPDATE user SET type=(?) WHERE id=(?)";
            jdbcTemplate.update(updateSql,2,id);
        }

        @Override
        public void setTableAndRestaurantToNull(String userId) {
            final var updateSql = "UPDATE user SET restaurant_id=?,table_id=? WHERE id=(?)";
            jdbcTemplate.update(updateSql,null,null,userId);
        }
    }
