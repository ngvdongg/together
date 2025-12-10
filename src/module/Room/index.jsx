import React, { Component } from "react";
import { Route, Routes } from "react-router-dom";
import ListRoom from "./List";
import CreateRoom from "./Create";
import DetailRoom from "./Detail";

function Room(props) {
    return (
      <Routes>
        <Route path="/detail/:id" element={<DetailRoom/>} />
        <Route path="create" element={<CreateRoom/>} />
        <Route index element={<ListRoom />} />
      </Routes>
    );
}

export default Room;
