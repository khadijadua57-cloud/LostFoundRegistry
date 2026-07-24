// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LostFound {

    enum Status {
        Lost,
        Found,
        Returned
    }

    struct Item {
        uint id;
        string name;
        string description;
        address owner;
        Status status;
    }

    uint public itemCount;

    mapping(uint => Item) public items;

    event ItemReported(
        uint id,
        string name,
        address owner
    );

    event ItemFound(
        uint id
    );

    event ItemReturned(
        uint id
    );

    function reportLostItem(
        string memory _name,
        string memory _description
    ) public {

        require(bytes(_name).length > 0, "Item name is required");
        require(bytes(_description).length > 0, "Description is required");

        itemCount++;

        items[itemCount] = Item(
            itemCount,
            _name,
            _description,
            msg.sender,
            Status.Lost
        );

        emit ItemReported(
            itemCount,
            _name,
            msg.sender
        );
    }

    function markItemFound(uint _id) public {

        require(_id > 0 && _id <= itemCount, "Invalid item");

        require(
            items[_id].owner == msg.sender,
            "Only owner can update item"
        );

        require(
            items[_id].status == Status.Lost,
            "Item is not Lost"
        );

        items[_id].status = Status.Found;

        emit ItemFound(_id);

    }

    function confirmReturn(uint _id) public {

        require(_id > 0 && _id <= itemCount, "Invalid item");

        require(
            items[_id].owner == msg.sender,
            "Only owner can update item"
        );

        require(
            items[_id].status == Status.Found,
            "Item must be Found first"
        );

        items[_id].status = Status.Returned;

        emit ItemReturned(_id);

    }

    function getItem(uint _id)
        public
        view
        returns(Item memory)
    {
        return items[_id];
    }

}