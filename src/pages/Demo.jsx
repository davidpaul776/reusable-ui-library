import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Dropdown, DropdownItem } from '../components/ui/Dropdown';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { Pagination } from '../components/ui/Pagination';
import { Toast } from '../components/ui/Toast';
import { Tabs, TabPanel } from '../components/ui/Tabs';
import { useToggle } from '../lib/hooks/useToggle';
import { usePagination } from '../lib/hooks/usePagination';

const sampleData = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
  status: i % 2 === 0 ? 'Active' : 'Inactive',
}));

export function Demo() {
  const [isModalOpen, toggleModal] = useToggle(false);
  const [showToast, setShowToast] = useState(false);
  const { currentPage, totalPages, currentData, goToPage } = usePagination(sampleData, 10);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Reusable UI Library</h1>
          <p className="text-gray-600">A collection of beautiful, accessible React components</p>
        </header>

        <Tabs>
          <TabPanel label="Buttons & Inputs">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="lg">Large</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Input Fields</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-w-md">
                  <Input label="Email" type="email" placeholder="Enter your email" />
                  <Input label="Password" type="password" placeholder="Enter password" />
                  <Input 
                    label="With Error" 
                    error="This field is required" 
                    placeholder="Invalid input"
                  />
                  <Input 
                    label="With Helper Text" 
                    helperText="We'll never share your email" 
                    placeholder="example@email.com"
                  />
                </div>
              </CardContent>
            </Card>
          </TabPanel>

          <TabPanel label="Modal & Dropdown">
            <Card>
              <CardHeader>
                <CardTitle>Modal</CardTitle>
              </CardHeader>
              <CardContent>
                <Button onClick={toggleModal}>Open Modal</Button>
                <Modal isOpen={isModalOpen} onClose={toggleModal} title="Example Modal" size="md">
                  <p className="text-gray-700 mb-4">
                    This is a modal dialog. You can close it by clicking outside, pressing ESC, or using the close button.
                  </p>
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={toggleModal}>Cancel</Button>
                    <Button variant="primary" onClick={toggleModal}>Confirm</Button>
                  </div>
                </Modal>
              </CardContent>
            </Card>

           <Card className="mt-6">
  <CardHeader>
    <CardTitle>Dropdown</CardTitle>
  </CardHeader>
  <CardContent>
    <Dropdown trigger={<Button>Open Menu</Button>}>
      <DropdownItem
        onClick={() => alert('Edit clicked')}
        className="text-blue-600 hover:bg-blue-50"
      >
        Edit
      </DropdownItem>

      <DropdownItem
        onClick={() => alert('Duplicate clicked')}
        className="text-amber-600 hover:bg-amber-50"
      >
        Duplicate
      </DropdownItem>

      <DropdownItem
        onClick={() => alert('Delete clicked')}
        className="text-red-600 hover:bg-red-50"
      >
        Delete
      </DropdownItem>
    </Dropdown>
  </CardContent>
</Card>
 <Card className="mt-6">
              <CardHeader>
                <CardTitle>Dropdown</CardTitle>
              </CardHeader>
              <CardContent>
                <Dropdown trigger={<Button>Open Menu</Button>}>
                  <DropdownItem onClick={() => alert('Edit clicked')}>Edit</DropdownItem>
                  <DropdownItem onClick={() => alert('Duplicate clicked')}>Duplicate</DropdownItem>
                  <DropdownItem onClick={() => alert('Delete clicked')}>Delete</DropdownItem>
                </Dropdown>
              </CardContent>
            </Card>
          </TabPanel>

          <TabPanel label="Table & Pagination">
            <Card>
              <CardHeader>
                <CardTitle>Data Table with Pagination</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs ${
                            item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {item.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="mt-4">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                  />
                </div>
              </CardContent>
            </Card>
          </TabPanel>

          <TabPanel label="Toast">
            <Card>
              <CardHeader>
                <CardTitle>Toast Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button onClick={() => setShowToast(true)}>Show Toast</Button>
                </div>
                {showToast && (
                  <Toast
                    message="This is a toast notification!"
                    variant="success"
                    duration={3000}
                    onClose={() => setShowToast(false)}
                  />
                )}
              </CardContent>
            </Card>
          </TabPanel>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Card Component</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              This is a card component with header, content, and footer sections.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Learn More</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
