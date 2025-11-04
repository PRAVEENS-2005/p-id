import { useMemo } from "react"
import { useTable, useGlobalFilter } from "react-table"

const DataTable = () => {
  const data = useMemo(
    () => [
      { id: 1, name: "Pump P-101", type: "Pump" },
      { id: 2, name: "Valve V-12", type: "Valve" },
      { id: 3, name: "FT-22", type: "Sensor" },
    ],
    []
  )

  const columns = useMemo(
    () => [
      { Header: "ID", accessor: "id" },
      { Header: "Name", accessor: "name" },
      { Header: "Type", accessor: "type" },
    ],
    []
  )

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data })

  return (
    <table {...getTableProps()} className="w-full border border-gray-300">
      <thead className="bg-gray-100">
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column) => (
              <th
                {...column.getHeaderProps()}
                className="px-3 py-2 border border-gray-300 text-left"
              >
                {column.render("Header")}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {rows.map((row) => {
          prepareRow(row)
          return (
            <tr {...row.getRowProps()}>
              {row.cells.map((cell) => (
                <td
                  {...cell.getCellProps()}
                  className="px-3 py-2 border border-gray-300"
                >
                  {cell.render("Cell")}
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default DataTable
