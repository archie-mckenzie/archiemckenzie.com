import BackArrow from "@/components/BackArrow"
import BlogItem from "../../components/BlogItem"
import Title from "../../components/Title"

import { I18N } from '@generaltranslation/react'

export default function Blog() {
    return (
        <>
            <Title />
            <main>
                <I18N>
                <BlogItem 
                    title='Churchill on American Business Culture'
                    description='"Business to the American is more than the means of earning a living"'
                    href='/blog/churchill'
                    date='25th February, 2024'
                />
                <BlogItem 
                    title="AI won't end work"
                    description='The point of work is to solve problems, and we have no end of problems to solve'
                    href='/blog/ai'
                    date='22nd July, 2023'
                />
                </I18N>
            </main>
            <br/>
            <BackArrow />
            <br/><br/>
        </>
    )
}