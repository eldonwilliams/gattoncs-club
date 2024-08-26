import Link from 'next/link'
import React from 'react'
import { Button } from '~/components/ui/button'

interface ReturnToCoursesProps {}

function ReturnToCourses(props: ReturnToCoursesProps) {

  return (
    <Link href="/courses">
      <Button variant="outline">
        Return
      </Button>
    </Link>
  )
}

export default ReturnToCourses
