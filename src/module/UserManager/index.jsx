import React, { Component } from "react";
import { Route, Routes } from "react-router-dom";
// import DetailUserManager from "./Detail";
import ListUserManager from "./List";
import CreateUserManager from "./Create";

function UserManager(props) {
    return (
      <Routes>
        {/* <Route path="/detail/:id" element={<DetailUserManager/>} /> */}
        <Route path="create" element={<CreateUserManager/>} />
        <Route index element={<ListUserManager />} />
      </Routes>
    );
}

export default UserManager;
