package com.eatpay.application.daosInterface;


import com.eatpay.application.dtos.TableDTO;
import com.eatpay.domain.Table;

import java.util.List;


public interface TableDAO {

    public void createTable(Table table);

    void addUserToTable(String tableId, int capacityOccupied, String state);

    TableDTO getTableByNumber(String tableNumber,String restaurantId);

    TableDTO getTableById(String tableId);



    void setCapacityOcuppiedAndState(String tableId, int capacityOccupied, String state);

    void setCapacityOcuppied(String tableId, int capacityOccupied);

    List<TableDTO> getAllRestaurantTablesByState(String restaurantId,String state);
}
