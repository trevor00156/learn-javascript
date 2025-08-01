function createcard({title, description, channel_name, views, duration, thumbnail}){
  

  const card= document.createElement('div')
  card.className= 'cards'

  card.innerHTML=`
  <span class="thumbnail"><img src="${thumbnail}"></img></span>
  <div class="title">${title}</div>
  <span class="description">${description}</span>
  <span class="channelname">${channel_name}</span>
  <span class="views">${views}</span>
  <span class="duration">${duration}</span>
  

  
  `

  document.querySelector('.container').append(card)
}


createcard({title: 'this is title of page',description: 'this is description of the page' , channel_name: ' this is channel name ', views: 'this is views', thumbnail:'https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDf-xrqgUw55JSfKsoykKVhngkzRA '})
createcard({title: 'this is title of page',description: 'this is description of the page' , channel_name: ' this is channel name ', views: 'this is views', thumbnail:'this is thumbnail of the page' })
createcard({title: 'this is title of page',description: 'this is description of the page' , channel_name: ' this is channel name ', views: 'this is views', thumbnail:'this is thumbnail of the page' })
createcard({title: 'this is title of page',description: 'this is description of the page' , channel_name: ' this is channel name ', views: 'this is views', thumbnail:'this is thumbnail of the page' })


const button = document.querySelector('.button')

button.addEventListener('click', createcard);