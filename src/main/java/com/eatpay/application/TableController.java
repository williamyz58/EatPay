package com.eatpay.application;

import com.eatpay.application.daosInterface.CategoryDAO;
import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.TableDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.TableDTO;
import com.eatpay.application.dtos.UserDTO;
import com.eatpay.domain.Table;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TableController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private CategoryDAO categoryDAO;
	private TableDAO tableDAO;


	public TableController(UserDAO userDAO, RestaurantDAO restaurantDAO, CategoryDAO categoryDAO, TableDAO tableDAO) {
		this.userDAO = userDAO;
		this.restaurantDAO = restaurantDAO;
		this.categoryDAO = categoryDAO;
		this.tableDAO = tableDAO;
	}

	public void createTable(TableDTO tableDTO) {
		tableDAO.createTable(new Table(tableDTO));
	}

	public UserDTO adduserToTable(int userId, int restaurantId, int tableNumber) {
		UserDTO user=userDAO.getUserById(userId);
		TableDTO table = tableDAO.getTableByNumber(Integer.toString(tableNumber), Integer.toString(restaurantId));
		if(user.getTable_id()==null)
			incrementCapacityOccupied(table);
		else if (Integer.parseInt(user.getTable_id())!=Integer.parseInt(table.getId()))
			incrementCapacityOccupied(table);

		changeStateOftable("OCCUPIED", table);
		tableDAO.addUserToTable(table.getId(), table.getCapacity_occupied(), table.getState());
		return userDAO.addUserToTable(Integer.toString(userId), Integer.toString(restaurantId), table.getId());
	}
	private void changeStateOftable(String state, TableDTO table) {
		table.setState(state);
	}

	private void incrementCapacityOccupied(TableDTO table){
		table.setCapacity_occupied(table.getCapacity_occupied()+1);

	}

	public TableDTO getTableById(String tableId) {
		return tableDAO.getTableById(tableId);
	}

	public List<TableDTO> getAllTablesOccupiedByRestaurant(String restaurantId) {
		return tableDAO.getAllRestaurantTablesByState(restaurantId,"OCCUPIED");
	}


}
