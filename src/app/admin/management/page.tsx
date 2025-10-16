"use client";
import BlockComponents from "@/app/components/manageTab/BlockComponent";
import UserComfirm from "@/app/components/manageTab/UserComfirm";
import UserComponents from "@/app/components/manageTab/UserComponents";
import { Card, CardBody, Tab, Tabs } from "@heroui/react";
const ManagementPage = () => {
  return (
    <Card className="w-full">
      <CardBody>
        <Tabs fullWidth radius="full" color="primary" className="p-0 m-0">
          <Tab key="user" title="User" className="p-0 m-0">
            <UserComponents />
          </Tab>
          <Tab key="comfirm" title="Comfirm User">
            <UserComfirm/>
          </Tab>
          <Tab key="block" title="Block User">
            <BlockComponents/>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
};
export default ManagementPage;
