import React from 'react'
import { Accordion } from '@ark-ui/react/accordion'
import { FaArrowDown } from "react-icons/fa6";
import './Accordion.css';

const MyAccordian = () => {
  return (
    <div>
        <Accordion.Root defaultValue={['React']}>
      {['React', 'Solid', 'Vue', 'Svelte'].map((item) => (
        <Accordion.Item key={item} value={item}>
          <Accordion.ItemTrigger>
            What is {item}?
            <Accordion.ItemIndicator>
              <FaArrowDown />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>{item} is a JavaScript library for building user interfaces.</Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
    </div>
  )
}

export default MyAccordian