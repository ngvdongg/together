import React, { Component } from "react";
import { Route, Routes } from "react-router-dom";
import ListMemberInfoInRoom from "./List";
// import CreateMemberInfoInRoom from "./Create";
import DetailMemberInfoInRoom from "./Detail";

function MemberInfoInRoom(props) {
    return (
      <Routes>
        <Route path="/detail/:id" element={<DetailMemberInfoInRoom/>} />
        {/* <Route path="create" element={<CreateRoom/>} /> */}
        <Route index element={<ListMemberInfoInRoom />} />
      </Routes>
    );
}

export default MemberInfoInRoom;
