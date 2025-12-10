import React, { Component } from "react";
import {Layout as Container } from "antd";
import MenuLeft from "../../src/components/Menu/MenuLeft";
import HeaderContent from "../components/Header";
import './Layout.css'
const {Sider,Header, Content, Footer } = Container;

const Layout = (props) => {   
    const { children, pageClassName } = props;
    return (
        <Container theme="dark" >
            <div className="ant_layout_container">
                <Sider className="ant_layout_sider">
                    <MenuLeft/> 
                </Sider>
                <Content className="ant_layout_content">
                    <Header className="ant_layout_header">
                        <HeaderContent />
                    </Header>
                    <div className="layout_content">{children}</div>
                </Content>
            </div>
        </Container>
    );
}

export default Layout;