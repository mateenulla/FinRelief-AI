export default function DashboardCard({

title,

value,

color

}){

return(

<div
className="dashboard-card"
style={{
borderTop:`4px solid ${color}`
}}
>

<p>{title}</p>

<h2>{value}</h2>

</div>

)

}