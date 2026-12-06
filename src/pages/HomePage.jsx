import UserLayout from '../layout/UserLayout'
import Products from '../components/products/Products'

export default function HomePage() {
  return (
    <UserLayout>
      <main>
        <Products />
      </main>
    </UserLayout>
  )
}
