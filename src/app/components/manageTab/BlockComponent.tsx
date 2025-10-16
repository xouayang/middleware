import { queryUserType } from "@/app/types/type";
import { toastError } from "@/app/utils/toast";
import { queryUserData } from "@/app/utils/userData";
import {
  Table,
  getKeyValue,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Chip,
  Input,
} from "@heroui/react";
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
const BlockComponents = () => {
  const [queryUser, setQueryUser] = useState<queryUserType[]>([]);
  const [search, setSearch] = useState("");
  const fetchUser = async () => {
    try {
      const result = await queryUserData();
      if (Array.isArray(result)) {
        setQueryUser(result);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error occurred";
      toastError(message);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  const filteredUsers = useMemo(() => {
    const term = search.toLowerCase();
    return queryUser
      .filter((u) => u.status === 2)
      .filter(
        (u) =>
          u.name.toLowerCase().includes(term) ||
          u.email.toLowerCase().includes(term)
      );
  }, [search, queryUser]);

  return (
    <div className="max-w-5xl mx-auto mt-2 space-y-4">
      <div className="flex flex-row items-center justify-end">
        <Input
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          startContent={<FiSearch />}
          variant="bordered"
        />
      </div>
      <Table
        // className="max-w-5xl mx-auto mt-2"
        color="primary"
        defaultSelectedKeys={["2"]}
        selectionMode="single"
        aria-label="Example table with custom cells"
      >
        <TableHeader>
          <TableColumn key="name">NAME</TableColumn>
          <TableColumn key="email">EMAIL</TableColumn>
          <TableColumn key="role">ROLE</TableColumn>
          <TableColumn key="status">STATUS</TableColumn>
          <TableColumn key="createdAt">CREATE DATE</TableColumn>
        </TableHeader>
        <TableBody items={filteredUsers}>
          {(item) => (
            <TableRow key={item.id}>
              {(columnKey) => {
                switch (columnKey) {
                  case "createdAt":
                    return (
                      <TableCell>
                        {new Date(item.createdAt).toLocaleDateString("en-Us", {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </TableCell>
                    );
                  case "status":
                    return (
                      <TableCell>
                        {item.status === 1 ? (
                          <Chip
                            color="success"
                            size="sm"
                            className="text-white"
                          >
                            Active
                          </Chip>
                        ) : item.status === 0 ? (
                          <Chip
                            color="warning"
                            size="sm"
                            className="text-white"
                          >
                            Pending
                          </Chip>
                        ) : (
                          <Chip color="danger" size="sm" className="text-white">
                            Block
                          </Chip>
                        )}
                      </TableCell>
                    );
                  default:
                    return (
                      <TableCell>
                        {getKeyValue(item, columnKey) ?? ""}
                      </TableCell>
                    );
                }
              }}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
export default BlockComponents;
