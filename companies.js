import { members, compare } from './src/universe.js'

const day = process.argv[2] ?? '2024-01-02'
const companies = members(day)
console.log(day, companies.length, 'members')
console.log(companies.map(company => company.code).sort().join(' '))
console.log('Using the year-end list on this date would give us')
console.log(compare(day))
