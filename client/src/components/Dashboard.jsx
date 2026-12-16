import React from "react";
import { Link } from "react-router-dom";
import { Layout, Card, Row, Col, Typography } from "antd";
import TimeManagement from "../svg/TimeManagement.svg?react";
import CreateTasks from "../svg/CreateTasks.svg?react";
import ViewData from "../svg/ViewData.svg?react";

const imageStyles = {
  paddingTop: "10%",
};

const Dashboard = (params) => {

  return (
    <Layout.Content style={{marginTop: '20px'}}>
      <Row justify="center">
        <Col>
          <Typography.Title>Welcome back, {localStorage.getItem("username")}</Typography.Title>
        </Col>
      </Row>
      <Row justify="space-around">
        <Col
          style={{ marginTop: "2vh" }}
          xs={{ span: "24" }}
          lg={{ span: "7" }}
        >
          <Link to="/manage-task">
            <Card hoverable style={imageStyles} cover={<TimeManagement />}>
              <Typography.Title style={{ textAlign: "center" }}>
                Manage Tasks
              </Typography.Title>
            </Card>
          </Link>
        </Col>
        <Col
          style={{ marginTop: "2vh" }}
          xs={{ span: "24" }}
          lg={{ span: "7" }}
        >
          <Link to="/create-task">
            <Card hoverable style={imageStyles} cover={<CreateTasks />}>
              <Typography.Title style={{ textAlign: "center" }}>
                Create Tasks
              </Typography.Title>
            </Card>
          </Link>
        </Col>
        <Col
          style={{ marginTop: "2vh" }}
          xs={{ span: "24" }}
          lg={{ span: "7" }}
        >
          <Card hoverable style={imageStyles} cover={<ViewData />}>
            <Typography.Title style={{ textAlign: "center" }}>
              View Data
            </Typography.Title>
          </Card>
        </Col>
      </Row>
    </Layout.Content>
  );
};

export default Dashboard;
