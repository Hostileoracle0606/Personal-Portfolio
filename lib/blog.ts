import { BlogPost, PostType } from './types/blog'

export const posts: BlogPost[] = [
  {
    slug: 'before-you-change-the-world',
    type: 'note',
    title: 'Before You Change The World',
    date: '2026-05-05',
    excerpt:
      'Notes on the system that keeps the work standing: process, simplicity, and the case for solving one problem well before scaling.',
    tags: ['building', 'process', 'reflection'],
    readTime: 4,
    content: `Every hackathon I've been to, I've watched people try to change the world. I've been one of them.

Not metaphorically. Literally. The first slide of every pitch says "we will solve [enormous problem]" and the team has 36 hours to do it. We hadn't built it before. We hadn't used the tools. We hadn't talked to anyone who had the problem. None of that stopped us. We opened the editor, spun up a frontend, wired an API, and hoped the demo lit up at the end.

Some of those demos lit up. Most didn't. The ones that didn't usually built something that ran but didn't matter. The ones that did usually built something small, then forgot to mention they hadn't actually solved the world.

I've made both versions of the mistake. They turn out to be the same mistake. We were attached to the outcome and skipped the process.

## Method as protection

I keep coming back to the stages. Planning, wireframing, prototyping, feedback, iteration, implementation. I have skipped every one of them at some point. The skip never paid off.

The reason I skip is that the early stages don't feel like building. Sketching a wireframe doesn't produce code. Talking to a user doesn't compile. Iterating on a prototype throws away the work I just did. None of it shows up in the deploy log. So I skip. I go straight to implementation. I pat myself on the back when something runs.

Then I find out, three days from the demo, that the thing I built solves the wrong problem. Or solves the right problem in a way no one wants to use. Or works only on the path I tested, not the path users actually take. The iteration I skipped at the start has to happen at the end, except now it costs me the entire codebase instead of an hour with a sketchpad.

I have learned this enough times that I should know better by now. I do not always know better. There are no shortcuts in the method, and the method is the only thing protecting me from finding out which shortcut I picked the wrong week to try.

## The discipline of subtraction

The other thing I keep relearning is that the simplest version is almost always the right one.

Simplicity is not a starting condition for me. It is an outcome. I earn it by deleting. A complicated version of my work looks like effort. A simple version looks like I didn't try. In the long run only one of them keeps running.

The small check I run when I think I am finished is whether the product would still work if I removed the line, the file, the dependency I am about to commit. The honest answer is yes more often than I would like. The line goes. The file goes. The dependency goes.

The instinct to add more is the same instinct that makes me skip the system. Both feel productive. Both delay shipping. Both come from being more interested in what I'm building than in whether anyone needs it.

## On the line between borrow and build

Early on I thought writing everything myself was the point. That real engineering meant building from scratch. It is not. Real engineering means choosing what to build and what to import.

The interesting part of anything I've shipped is a small custom layer on top of a large pile of code other people wrote. The small custom layer is where my judgment lives. The pile is what makes the layer possible. Whenever I forget that, the project gets bigger and slower for no reason a recruiter or a user will ever see.

Open source compresses time. A library I import is the distilled output of someone else's hundreds of hours of debugging. I inherit those hours. I inherit the bugs they fixed. I inherit the edge cases they documented. The cost of not standing on those shoulders is paying for them myself, in my own time.

AI has changed the tools, not the rules. A model can write me the function. A model cannot tell me whether the function should exist. The system still runs above the model. Planning, wireframing, prototyping, feedback, iteration, implementation. The fastest model in the world cannot skip a stage I didn't run.

## On choosing the smaller problem

The thing I keep returning to is unglamorous. Before changing the world, solve one big problem really well.

Pick a real problem someone has. Solve it for that one person. Watch them use it. Adjust. Watch them use it again. The thing I built was always smaller than the thing I wanted to ship. It was also the only thing I had ever shipped that someone actually used. From there, scale came from extracting the lesson, not from widening the ambition.

The builders I admire most do not look like they are working hard. They look like they are paying close attention. The work itself looks small. What's behind the work is a long history of choosing, over and over, to respect the method when the outcome was the thing they wanted most.

If my ambition runs ahead of my method, the method is what gives. I keep relearning that. I suspect I always will.`,
  },
]

export function getPostsByType(type?: PostType) {
  if (!type) return posts
  return posts.filter(p => p.type === type)
}
