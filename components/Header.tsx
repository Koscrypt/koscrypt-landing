import type { NextPage } from 'next'
import { Navbar, Button, Link, Text, Card, Radio } from "@nextui-org/react";
import { useTheme as useNextTheme } from 'next-themes'
import { Switch, useTheme } from '@nextui-org/react'
import { HiSun, HiMoon } from "react-icons/hi";
import Image from 'next/image';
import Logo from '../public/Logo.png'

const Header: NextPage = () => {
  const { setTheme } = useNextTheme();
  const { isDark, type } = useTheme();
  console.log(type)
  return (
    <header>
      <Navbar isCompact variant={'sticky'} color="primary">
        <Navbar.Brand>
          <Image src={Logo} alt="logotype" width={80} height={50}/>
        </Navbar.Brand>
        <Navbar.Content hideIn="xs" variant="underline">
          <Navbar.Link href="#">Features</Navbar.Link>
          <Navbar.Link isActive href="#">Customers</Navbar.Link>
          <Navbar.Link href="#">Pricing</Navbar.Link>
          <Navbar.Link href="#">Company</Navbar.Link>
        </Navbar.Content>
        <Navbar.Content >
          <Navbar.Item>
            <Switch
              bordered
              checked={isDark}
              onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
              iconOn={<HiMoon />}
              iconOff={<HiSun />}
            />
          </Navbar.Item>
        </Navbar.Content>
      </Navbar>
    </header>
  )
}

export default Header