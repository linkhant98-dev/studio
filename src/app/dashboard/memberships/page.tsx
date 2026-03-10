import {
  File,
  ListFilter,
  PlusCircle,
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
import { MembershipStatus } from "@/lib/types"

const applications = [
  { id: "M001", name: "John Doe", association_type: "Individual", status: "Approved", email: "john.doe@example.com", date: "2023-10-25" },
  { id: "M002", name: "Jane Smith", association_type: "Corporate", status: "Review", email: "jane.smith@example.com", date: "2023-10-26" },
  { id: "M003", name: "Acme Inc.", association_type: "Corporate", status: "Pending", email: "contact@acme.com", date: "2023-10-27" },
  { id: "M004", name: "Peter Jones", association_type: "Individual", status: "Rejected", email: "peter.jones@example.com", date: "2023-10-28" },
  { id: "M005", name: "Innovate LLC", association_type: "Corporate", status: "Revision Required", email: "hello@innovate.com", date: "2023-10-29" },
]

const statusVariant: { [key in MembershipStatus]: "default" | "secondary" | "destructive" | "outline" } = {
    Approved: "default",
    Review: "secondary",
    Pending: "outline",
    Rejected: "destructive",
    "Revision Required": "destructive"
}


export default function MembershipsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Memberships</CardTitle>
                <CardDescription>
                Manage membership applications and member data.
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
                  Approved
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Review</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Rejected
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Member
              </span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant Name</TableHead>
              <TableHead>Association Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Application Date</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((app) => (
                <TableRow key={app.id}>
                    <TableCell>
                        <div className="font-medium">{app.name}</div>
                        <div className="text-sm text-muted-foreground">{app.email}</div>
                    </TableCell>
                    <TableCell>{app.association_type}</TableCell>
                    <TableCell>
                        <Badge variant={statusVariant[app.status as MembershipStatus]}>{app.status}</Badge>
                    </TableCell>
                    <TableCell>{app.date}</TableCell>
                    <TableCell>
                        <Button variant="outline" size="sm">View</Button>
                    </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          Showing <strong>1-5</strong> of <strong>{applications.length}</strong> applications
        </div>
      </CardFooter>
    </Card>
  )
}
