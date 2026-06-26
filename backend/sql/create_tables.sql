create table users (
	id BIGSERIAL PRIMARY KEY,
    mail VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT null,
    role VARCHAR(50) NOT NULL DEFAULT 'student'
)

create table quizz (
	id BIGSERIAL PRIMARY KEY,
	name VARCHAR(255) NOT null
)

create table question (
	id BIGSERIAL PRIMARY KEY,
	value VARCHAR(255) NOT null,
	quizz_id BIGINT,
	foreign key (quizz_id) references quizz(id) on delete cascade
)

create table groups (
	id BIGSERIAL PRIMARY KEY,
	name VARCHAR(255) NOT null
)

create table users_groups (
	user_id BIGINT,
	group_id BIGINT,
	foreign key (user_id) references users(id) on delete cascade,
	foreign key (group_id) references groups(id) on delete cascade,
	primary key (user_id, group_id)
);

create table groups_quizz (
	group_id BIGINT,
	quizz_id BIGINT,
	foreign key (group_id) references groups(id) on delete cascade,
	foreign key (quizz_id) references quizz(id) on delete cascade,
	primary key (group_id, quizz_id)
);
