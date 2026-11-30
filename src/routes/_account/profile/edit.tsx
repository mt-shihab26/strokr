import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_account/profile/edit')({
  component: ProfileEdit,
})

function ProfileEdit() {
  return <div>Hello "/_account/profile/edit"!</div>
}
