import { createFileRoute } from '@tanstack/react-router'
import { Button } from "antd";

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <>
      <Button type="primary">Primary Button</Button>
    </>
  )
}
