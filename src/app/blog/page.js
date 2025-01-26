import BackArrow from "@/components/BackArrow"
import BlogItem from "../../components/BlogItem"
import Title from "../../components/Title"

export default function Blog() {

    return (
        <>
            <Title />
            <main>
                <BlogItem 
                    title='Churchill on American Business Culture'
                    description='"Business to the American is more than the means of earning a living"'
                    href='https://archiemckenzie.substack.com/p/churchill-on-american-ambition'
                    date='25th February, 2024'
                />
                <BlogItem 
                    title="AI won't end work"
                    description='The point of work is to solve problems, and we have no end of problems to solve'
                    href='https://archiemckenzie.substack.com/p/ai-wont-end-work'
                    date='22nd July, 2023'
                />
            </main>
            <br/>
            <BackArrow />
            <br/><br/>
        </>
    )
}