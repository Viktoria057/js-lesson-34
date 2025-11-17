import $ from 'jquery'
import '@css/style.css'
import Post from '@model/post'
import data from '@assets/data'
import logo from '@assets/webpack_icon'
import xml from '@assets/data.xml'
import csv from '@assets/data.csv'

console.log('CSV:', csv)
console.log('XML:', xml)

const post = new Post('Webpack Post Title', logo)
$('pre').html(post.toString())
console.log('JSON data:', data)
