import React, { ReactNode } from 'react'

const HomeLayout = ({ children }: { children: ReactNode}) => {
  return (
    <main className='relative'>
      Navbar

      <div className='flex'>
        Sidebar

        <section className="flex min-">

        </section>
      </div>

      {children}
    </main>
  )
}

export default HomeLayout 