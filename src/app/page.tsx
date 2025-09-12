import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'
import AuthClientPage from './auth/auth-client'

type Props = {}

const page = (props: Props) => {
  return (
    <div><AuthClientPage/></div>
  )
}

export default page