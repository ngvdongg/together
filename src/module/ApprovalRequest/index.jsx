import React, { Component } from "react";
import { Route, Routes } from "react-router-dom";
import DetailApprovalRequest from "./Detail";
import ListApprovalRequest from "./List";

function ApprovalRequest(props) {
    return (
      <Routes>
        <Route path="/detail/:id" element={<DetailApprovalRequest/>} />
        <Route index element={<ListApprovalRequest />} />
      </Routes>
    );
}

export default ApprovalRequest;
