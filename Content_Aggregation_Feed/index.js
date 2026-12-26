import Parser from "rss-parser";
import promptModule from 'prompt-sync';

const parser = new Parser();
const prompt = promptModule({sigint: true}); //sigint config allows you to exit your app
const customItems = [];

const urls = ["https://www.bonappetit.com/feed/recipes-rss-feed/rss",
    "https://www.budgetbytes.com/category/recipes/feed/",
    //"https://www.reddit.com/r/recipes/.rss"
];

const main = async () => {
    const feedItems = [];

    //fecthes the contents of the RSS feed URL  and prepares them in a structured format
    const awaitableRequests = urls.map(url => parser.parseURL(url));


    //waits for all the requests to external URLs to return with responses before completing
    const responses = await Promise.all(awaitableRequests);

    ;
    print(aggregate(responses, feedItems));
    
};

const aggregate = (responses, feedItems) => {
    for (let {items} of responses)
    {
        for (let {title, link} of items)
        {
           
            feedItems.push({title, link});
            
        }
    }
    return feedItems;
}

const print = feedItems => {
    const res = prompt('Add Item: ');
    const [title, link] = res.split(',');
    if(![title, link].includes(undefined)){customItems.push({title, link})};
    console.table(feedItems.concat(customItems));
    console.log('last updated: ', (new Date()).toLocaleDateString() && (new Date()).toLocaleTimeString());
}

setInterval(main, 1000).setInterval;