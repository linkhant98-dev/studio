import {
  File,
  ListFilter,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PaymentMethod, PaymentStatus } from "@/lib/types"

const payments = [
  { id: "P001", membership_id: "M001", member_name: "John Doe", amount: 50000, method: "Slip Upload", status: "Verified", date: "2023-11-01" },
  { id: "P002", membership_id: "M006", member_name: "Global Corp", amount: 250000, method: "Slip Upload", status: "Pending", date: "2023-11-02" },
  { id: "P003", membership_id: "M007", member_name: "Synergy Ltd", amount: 250000, method: "KPay", status: "Paid", date: "2023-11-02" },
  { id: "P004", membership_id: "M008", member_name: "Alice Johnson", amount: 50000, method: "Slip Upload", status: "Rejected", date: "2023-11-03" },
  { id: "P005", membership_id: "M009", member_name: "Tech Solutions", amount: 250000, method: "AYA Pay", status: "Verified", date: "2023-11-04" },
]

const statusVariant: { [key in PaymentStatus]: "default" | "secondary" | "destructive" | "outline" } = {
    Pending: "outline",
    Paid: "secondary",
    Verified: "default",
    Rejected: "destructive",
}

const methodVariant: { [key in PaymentMethod]: "default" | "secondary" | "outline" } = {
    "AYA Pay": "secondary",
    "KPay": "secondary",
    "Slip Upload": "outline"
}


export default function PaymentsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Payments</CardTitle>
                <CardDescription>
                Verify payments and manage transactions.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
              </span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filter
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>
                  Pending
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Verified</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Rejected
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member Name</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((payment) => (
                <TableRow key={payment.id}>
                    <TableCell>
                        <div className="font-medium">{payment.member_name}</div>
                        <div className="text-sm text-muted-foreground">ID: {payment.membership_id}</div>
                    </TableCell>
                    <TableCell>{payment.amount.toLocaleString()} MMK</TableCell>
                    <TableCell>
                        <Badge variant={methodVariant[payment.method as PaymentMethod]} className="capitalize">{payment.method}</Badge>
                    </TableCell>
                     <TableCell>
                        <Badge variant={statusVariant[payment.status as PaymentStatus]}>{payment.status}</Badge>
                    </TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                        <Button variant="outline" size="sm">Verify</Button>
                    </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          Showing <strong>1-5</strong> of <strong>{payments.length}</strong> payments
        </div>
      </CardFooter>
    </Card>
  )
}
